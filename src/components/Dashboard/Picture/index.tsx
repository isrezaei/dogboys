import React from "react";
import { Avatar, Button, Image, VStack } from "@chakra-ui/react";
import { User } from "@/types";
import { useRouter } from "next/navigation";
import { useLocalStorage } from "react-use";

const Picture = ({ user }: { user: User }) => {
  const router = useRouter();

  const [value, setValue, remove] = useLocalStorage("user");

  const handelLogout = () => {
    remove();
    router.push("/login");
  };

  return (
    <VStack>
      <Avatar.Root size={"2xl"}>
        <Avatar.Fallback name={user?.name.first} />
        <Avatar.Image src={user?.picture.large} />
      </Avatar.Root>

      <Button onClick={handelLogout} size={"xs"} colorPalette={"red"}>
        Logout
      </Button>
    </VStack>
  );
};

export default Picture;
