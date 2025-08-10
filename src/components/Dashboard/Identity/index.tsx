import React from "react";
import { Box, Stack, Text } from "@chakra-ui/react";
import { User } from "@/types";

const Identity = ({ user }: { user: User }) => {
  return (
    <Box>
      <Text fontSize="xl" fontWeight="bold">
        {`${user?.name.title} 
          ${user?.name.first} 
          ${user?.name.last}`}
      </Text>
      <Text fontSize={"sm"}>{user?.gender}</Text>
      <Text fontSize={"sm"}>
        {user?.dob.age}
        {"  "}
        years old
      </Text>
    </Box>
  );
};

export default Identity;
