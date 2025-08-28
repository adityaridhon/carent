import { Button } from "@/components/ui/button";
import { FaG } from "react-icons/fa6";
import { signIn } from "@/auth";

const LoginButton = () => {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("google");
      }}
    >
      <Button className="flex items-center w-full">
        <FaG />
        Login
      </Button>
    </form>
  );
};

export default LoginButton;
