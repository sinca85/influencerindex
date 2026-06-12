import InfluencerMosaic from "@/components/InfluencerMosaic";
import { mockCreators } from "@/data/mockCreators";

export default function WallPage() {
  return <InfluencerMosaic creators={mockCreators} />;
}