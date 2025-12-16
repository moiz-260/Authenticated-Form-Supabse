import AuthForm from "@/components/auth/AuthForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <AuthForm />
    </div>
  );
}
