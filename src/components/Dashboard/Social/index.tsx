import React from "react";
import { Box, Text } from "@chakra-ui/react";
import { User } from "@/types";

const Social = ({ user }: { user: User }) => {
  return (
    <Box border="1px" borderRadius="md" padding={4}>
      <Text fontWeight="semibold">Contact Information</Text>
      <Text>Email: {user.email}</Text>
      <Text>Phone: {user.phone}</Text>
      <Text>Cell: {user.cell}</Text>
      <Text>Username: {user.login.username}</Text>
    </Box>
  );
};

export default Social;
