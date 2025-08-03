import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/use-theme"
import { useCallback, useMemo } from "react"
export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const toggleMode = useCallback(function () {
    switch (theme) {
      case "light":
        setTheme("dark");
        break;
      case "dark":
        setTheme("system");
        break;
      case "system":
        setTheme("light");
        break;
    }
  }, [theme, setTheme]);
  const varient = useMemo((
  ) => {
    return theme === "system" ? "secondary" : "ghost";
  }, [theme])
  return (
    <Button onClick={toggleMode} variant={varient} size="icon">
      <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
    </Button>
  )
}