declare module 'virtual:konten' {
  const data: import('./konten.ts').DataKonten
  export default data
}

declare module 'virtual:quiz' {
  const quiz: Record<string, import('./konten.ts').Quiz>
  export default quiz
}
