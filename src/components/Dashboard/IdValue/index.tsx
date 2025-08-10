import React from "react";
import { Box, Text } from "@chakra-ui/react";
import { User } from "@/types";

const IdValue = ({ user }: { user: User }) => {
  return (
    <Box border="1px" borderRadius="md" padding={4}>
      <Text fontWeight="semibold">ID Information</Text>
      <Text>SSN: {user.id.value}</Text>
    </Box>
  );
};

export default IdValue;
