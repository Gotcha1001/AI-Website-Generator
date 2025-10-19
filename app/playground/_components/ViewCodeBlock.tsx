import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import SyntaxHighLighter from "react-syntax-highlighter";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

function ViewCodeBlock({ children, code }: any) {
  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    toast.success("Code Copied...");
  };
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="min-w-7xl max-h-[80vh] flex flex-col overflow-auto">
        <DialogHeader>
          <DialogTitle>
            <div className="flex gap-4 items-center">
              Source Code
              <span>
                <Button
                  onClick={handleCopy}
                  className="cursor pointer"
                  variant={"work"}
                >
                  <Copy />
                </Button>
              </span>
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className="overflow-y-auto flex-1 mt-2">
          <SyntaxHighLighter>{code}</SyntaxHighLighter>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ViewCodeBlock;
