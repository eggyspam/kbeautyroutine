import { ThemeProvider } from '../ThemeProvider'
import { ThemeToggle } from '../ThemeToggle'

export default function ThemeToggleExample() {
  return (
    <ThemeProvider>
      <div className="p-8 bg-background text-foreground">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Theme Toggle Example</h3>
          <ThemeToggle />
        </div>
        <p className="mt-4 text-muted-foreground">Click the toggle to switch between light and dark mode</p>
      </div>
    </ThemeProvider>
  )
}