import React from "react";
import { Box, Text } from "@chakra-ui/react";
import { User } from "@/types";

const Address = ({ user }: { user: User }) => {
  return (
    <Box border="1px" borderRadius="md" padding={4}>
      <Text fontWeight="semibold">Location</Text>
      <Text>{`${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state}, ${user.location.country} - ${user.location.postcode}`}</Text>
      <Text>
        Coordinates:
        {"  "}
        {user.location.coordinates.latitude}
        {"  "}
        {user.location.coordinates.longitude}
      </Text>
      <Text>
        Timezone:
        {"  "}
        {user.location.timezone.description}
      </Text>
    </Box>
  );
};

export default Address;
