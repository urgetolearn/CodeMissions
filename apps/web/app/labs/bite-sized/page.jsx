import { BiteSizedCompiler } from "@/components/bite-sized-compiler";

export const metadata = {
  title: "BiteSized Compiler Lab",
};

export default function BiteSizedLabPage() {
  return (
    <main className="container-shell space-y-5">
      <BiteSizedCompiler
        title="BiteSizedCompiler"
        prompt="Drag blocks or fill blanks to solve a basic DSA-style search routine."
        defaultLanguage="python"
      />
    </main>
  );
}
