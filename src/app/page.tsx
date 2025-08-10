"use client";

import { Button } from "@chakra-ui/react";
import Link from "next/link";

export default function Home() {
  return (
    <Link href={"/login"}>
      <Button>Lets to Login Bro</Button>
    </Link>
  );
}
