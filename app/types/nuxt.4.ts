declare module '#app' {
  interface NuxtApp {
    $greet: (name: string) => string
  }
}

export {}