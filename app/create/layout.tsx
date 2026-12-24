import StepProgress from "../components/create/StepProgress";
import { CreateBookProvider } from "../context/CreateBookContext";

export default function CreateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CreateBookProvider>
      <StepProgress />

      {children}
    </CreateBookProvider>
  );
}