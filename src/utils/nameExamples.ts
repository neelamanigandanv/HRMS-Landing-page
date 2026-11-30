export interface NameExamples {
  fullName: string

  firstName: string

  lastName: string
}

const NAME_EXAMPLES: Record<string, NameExamples> = {
  AU: {
    fullName: "e.g., Alex Taylor",
    firstName: "e.g., Alex",
    lastName: "e.g., Taylor",
  },

  CA: {
    fullName: "e.g., Alex Morgan",
    firstName: "e.g., Alex",
    lastName: "e.g., Morgan",
  },

  CN: {
    fullName: "e.g., Jack Zhang",
    firstName: "e.g., Jack",
    lastName: "e.g., Zhang",
  },

  DE: {
    fullName: "z. B. Anna Müller",
    firstName: "z. B. Anna",
    lastName: "z. B. Müller",
  },

  FR: {
    fullName: "ex. Camille Martin",
    firstName: "ex. Camille",
    lastName: "ex. Martin",
  },

  GB: {
    fullName: "e.g., Alex Taylor",
    firstName: "e.g., Alex",
    lastName: "e.g., Taylor",
  },

  IN: {
    fullName: "e.g., Kavya Sharma",
    firstName: "e.g., Kavya",
    lastName: "e.g., Sharma",
  },

  JP: {
    fullName: "e.g., Taro Yamada",
    firstName: "e.g., Taro",
    lastName: "e.g., Yamada",
  },

  NL: {
    fullName: "bijv. Noor de Vries",
    firstName: "bijv. Noor",
    lastName: "bijv. de Vries",
  },

  PH: {
    fullName: "e.g., Maria Santos",
    firstName: "e.g., Maria",
    lastName: "e.g., Santos",
  },

  SA: {
    fullName: "e.g., Omar Hassan",
    firstName: "e.g., Omar",
    lastName: "e.g., Hassan",
  },

  SG: {
    fullName: "e.g., Daniel Tan",
    firstName: "e.g., Daniel",
    lastName: "e.g., Tan",
  },

  US: {
    fullName: "e.g., Alex Morgan",
    firstName: "e.g., Alex",
    lastName: "e.g., Morgan",
  },

  ZA: {
    fullName: "e.g., Sipho Dlamini",
    firstName: "e.g., Sipho",
    lastName: "e.g., Dlamini",
  },
}

const DEFAULT_NAME_EXAMPLES: NameExamples = {
  fullName: "e.g., Alex Morgan",

  firstName: "e.g., Alex",

  lastName: "e.g., Morgan",
}

export function getNameExamples(countryCode: string): NameExamples {
  return NAME_EXAMPLES[countryCode.toUpperCase()] || DEFAULT_NAME_EXAMPLES
}
