import ThemeToggle from "./components/common/ThemeToggle";

import Card from "./components/ui/Card";

import Button from "./components/ui/Button";

import Input from "./components/ui/Input";

function App() {
  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        p-8
      "
    >
      <div className="w-full max-w-2xl space-y-6">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>

        <Card>
          <h1 className="text-4xl font-bold">
            EduDashboard
          </h1>

          <p
            className="mt-3"
            style={{
              color: "var(--muted)",
            }}
          >
            Production-level theme system
          </p>

          <div className="mt-6 space-y-4">
            <Input placeholder="Email" />

            <Input
              type="password"
              placeholder="Password"
            />

            <Button>
              Continue
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default App;