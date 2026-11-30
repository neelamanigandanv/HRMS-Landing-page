import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"

import {
  CountryInfo,
  detectUserCountry,
  SUPPORTED_COUNTRIES,
} from "../utils/phoneUtils"

import { getNameExamples, NameExamples } from "../utils/nameExamples"

interface VisitorCountryContextValue {
  country: CountryInfo

  countryCode: string

  detectionSource: "browser" | "ip"

  nameExamples: NameExamples
}

const VisitorCountryContext =
  createContext<VisitorCountryContextValue | undefined>(undefined)

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

async function fetchCountryCode(
  url: string,
  field: "country" | "country_code",
): Promise<string> {
  const controller = new AbortController()

  const timeout = setTimeout(() => controller.abort(), 2500)

  try {
    const response = await fetch(url, { signal: controller.signal })

    if (!response.ok) {
      throw new Error(`Country lookup failed with status ${response.status}`)
    }

    const data: unknown = await response.json()

    if (!isRecord(data)) {
      throw new Error("Country lookup returned an invalid response")
    }

    const rawCountryCode = data[field]

    if (typeof rawCountryCode !== "string") {
      throw new Error("Country lookup returned an invalid response")
    }

    const countryCode = rawCountryCode.toUpperCase()

    if (!/^[A-Z]{2}$/.test(countryCode)) {
      throw new Error("Country lookup returned an invalid country code")
    }

    return countryCode
  } finally {
    clearTimeout(timeout)
  }
}

export function VisitorCountryProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState<CountryInfo>(() => detectUserCountry())

  const [countryCode, setCountryCode] = useState(() => detectUserCountry().code)

  const [detectionSource, setDetectionSource] = useState<"browser" | "ip">(
    "browser",
  )

  useEffect(() => {
    if (typeof window !== "undefined") {
      const countryOverride = new URLSearchParams(window.location.search).get(
        "country",
      )

      if (
        countryOverride &&
        SUPPORTED_COUNTRIES.some(
          (supportedCountry) =>
            supportedCountry.code.toLowerCase() ===
            countryOverride.toLowerCase(),
        )
      ) {
        return
      }
    }

    let active = true

    const detectCountry = async () => {
      let countryCode: string

      try {
        countryCode = await fetchCountryCode(
          "https://api.country.is/",
          "country",
        )
      } catch {
        try {
          countryCode = await fetchCountryCode(
            "https://ipapi.co/json/",
            "country_code",
          )
        } catch {
          return
        }
      }

      const detectedCountry = SUPPORTED_COUNTRIES.find(
        (supportedCountry) => supportedCountry.code === countryCode,
      )

      if (active) {
        setCountryCode(countryCode)

        setDetectionSource("ip")

        if (detectedCountry) setCountry(detectedCountry)
      }
    }

    void detectCountry()

    return () => {
      active = false
    }
  }, [])

  const value = useMemo(
    () => ({
      country,

      countryCode,

      detectionSource,

      nameExamples: getNameExamples(countryCode),
    }),

    [country, countryCode, detectionSource],
  )

  return (
    <VisitorCountryContext.Provider value={value}>
      {children}
    </VisitorCountryContext.Provider>
  )
}

export function useVisitorCountry(): VisitorCountryContextValue {
  const context = useContext(VisitorCountryContext)

  if (!context) {
    throw new Error(
      "useVisitorCountry must be used within a VisitorCountryProvider",
    )
  }

  return context
}
