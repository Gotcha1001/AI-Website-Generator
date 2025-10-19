import { Button } from "@/components/ui/button";
import { OnSaveContext } from "@/context/OnSaveContext";
import Image from "next/image";
import React, { useContext } from "react";

function PlaygroundHeader() {
  const { onSaveData, setOnSaveData } = useContext(OnSaveContext);
  return (
    <div className="flex justify-between items-center p-4">
      <Image src={"/1.jpg"} alt="Logo" height={200} width={200} />
      <Button onClick={() => setOnSaveData(Date.now())}>Save</Button>
    </div>
  );
}

export default PlaygroundHeader;
