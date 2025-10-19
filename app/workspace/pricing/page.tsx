import { PricingTable } from "@clerk/nextjs";
import React from "react";

function Pricing() {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-3xl h-screen p-4">
      <h2 className="text-4xl gradient-title my-5">Pricing</h2>
      <PricingTable />
    </div>
  );
}

export default Pricing;
