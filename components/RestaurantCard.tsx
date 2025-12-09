import { Restaurant } from "@/lib/types";

export default function RestaurantCard({
  restaurant,
}: {
  restaurant: Restaurant;
}) {
  const name = restaurant.name ?? restaurant.id ?? "Unknown";
  const eta = restaurant.delivery_time_minutes
    ? `${restaurant.delivery_time_minutes} min`
    : "";
  const isOpen = (restaurant.rating ?? 0) > 4.0;

  return (
    <article
      className="relative flex flex-col justify-between bg-white shadow-sm hover:shadow-md transition-shadow border border-gray-100 p-4"
      style={{ width: "327px", height: "202px", borderRadius: "8px" }}
    >
      <div className="relative z-10 flex items-center gap-2">
        <span className="flex items-center gap-1.5 px-3 py-1 bg-white border border-gray-200 rounded-full shadow-sm text-[12px] font-medium text-gray-700">
          <span
            className={`w-2 h-2 rounded-full ${
              isOpen ? "bg-emerald-500" : "bg-gray-400"
            }`}
          />
          {isOpen ? "Open" : "Closed"}
        </span>
        {eta && (
          <span className="px-3 py-1 bg-white border border-gray-200 rounded-full shadow-sm text-[12px] font-medium text-gray-600">
            {eta}
          </span>
        )}
      </div>
      <div className="absolute top-0 right-0 w-[140px] h-[140px] pointer-events-none">
        {restaurant.image_url ? (
          <img
            src={restaurant.image_url}
            alt={name}
            className="w-full h-full object-contain rounded-tr-[8px]"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full text-5xl opacity-20">
            🍳
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-end justify-between w-full">
        <h3 className="text-[20px] font-bold text-gray-900 leading-tight">
          {name}
        </h3>
        <img src="images/CTA.png" alt="green CTA arrow" />
      </div>
    </article>
  );
}
