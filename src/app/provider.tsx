"use client";

import React from "react";
import { AbsoluteCenter, Container } from "@chakra-ui/react";
import { UiProvider } from "@/components/ui/provider";

const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <UiProvider>
      <AbsoluteCenter>
        <Container maxW={"sm"}>{children}</Container>
      </AbsoluteCenter>
    </UiProvider>
  );
};

export default Provider;
