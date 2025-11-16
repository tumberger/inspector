import { Button } from "@/components/ui/button";
import {
  PendingElicitationRequest,
  ElicitationResponse,
} from "./ElicitationTab";

type Props = {
  request: PendingElicitationRequest;
  onResolve: (id: number, response: ElicitationResponse) => void;
};

const ElicitationUrlRequest = ({ request, onResolve }: Props) => {
  const data = request.request;
  // Only handle URL-mode requests
  if (data.mode !== "url") return null;

  const handleAccept = () => {
    console.log("[inspector] elicitation url accept", data.elicitationId);
    onResolve(request.id, { action: "accept" });
  };
  const handleDecline = () => {
    console.log("[inspector] elicitation url decline", data.elicitationId);
    onResolve(request.id, { action: "decline" });
  };
  const handleCancel = () => {
    console.log("[inspector] elicitation url cancel", data.elicitationId);
    onResolve(request.id, { action: "cancel" });
  };

  return (
    <div className="flex gap-4 p-4 border rounded-lg space-y-4">
      <div className="flex-1 bg-gray-50 dark:bg-gray-800 dark:text-gray-100 p-2 rounded">
        <div className="space-y-2">
          <h4 className="font-semibold">User Action Required</h4>
          <p className="text-sm">{data.message}</p>
          <div className="mt-2">
            <a
              className="text-blue-600 hover:underline break-all"
              href={data.url}
              target="_blank"
              rel="noreferrer"
            >
              {data.url}
            </a>
          </div>
          <div className="text-xs text-muted-foreground mt-2">
            Elicitation ID: <code>{data.elicitationId}</code>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 justify-start">
        <Button type="button" onClick={handleAccept}>
          I completed this
        </Button>
        <Button type="button" variant="outline" onClick={handleDecline}>
          Decline
        </Button>
        <Button type="button" variant="outline" onClick={handleCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default ElicitationUrlRequest;
