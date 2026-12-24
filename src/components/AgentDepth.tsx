import AgentToolkit from "@/components/AgentToolkit";
import AgentTrace from "@/components/AgentTrace";
import EngineeringEvidence from "@/components/EngineeringEvidence";
import ConnectMcp from "@/components/ConnectMcp";
import { AgentStack } from "@/components/AgentEngineering";
import Footer from "@/components/Footer";

/** The deep agent sections, shared by /how-i-build-agents and its Arabic twin. */
export default function AgentDepth() {
  return (
    <>
      <AgentStack />
      <AgentToolkit />
      <AgentTrace />
      <EngineeringEvidence />
      <ConnectMcp />
      <Footer />
    </>
  );
}
