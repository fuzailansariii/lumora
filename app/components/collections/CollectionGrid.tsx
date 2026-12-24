import CollectionCard from "./CollectionCard";
import { collections } from "../../../data/collections";

export default function CollectionGrid() {
  return (
    <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((collection) => (
        <CollectionCard
          key={collection.id}
          collection={collection}
        />
      ))}
    </div>
  );
}