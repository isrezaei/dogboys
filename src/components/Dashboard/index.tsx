"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLocalStorage } from "react-use";
import { Grid, GridItem } from "@chakra-ui/react";
import { User } from "@/types";
import Picture from "@/components/Dashboard/Picture";
import Identity from "@/components/Dashboard/Identity";
import Address from "@/components/Dashboard/Address";
import Social from "@/components/Dashboard/Social";
import IdValue from "@/components/Dashboard/IdValue";

const Dashboard = () => {
  const [user, _] = useLocalStorage<User>("user");

  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <Grid templateColumns="repeat(3, 1fr)" gap={1}>
      <GridItem colSpan={1}>
        <Picture user={user} />
      </GridItem>

      <GridItem colSpan={2}>
        <Identity user={user} />
      </GridItem>

      <GridItem colSpan={3}>
        <Address user={user} />
      </GridItem>

      <GridItem colSpan={3}>
        <Social user={user} />
      </GridItem>

      <GridItem colSpan={3}>
        <IdValue user={user} />
      </GridItem>
    </Grid>
  );
};

export default Dashboard;
