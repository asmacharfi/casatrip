'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useMemo } from "react";
import { format } from 'date-fns';

import useCountries from "@/app/hooks/useCountries";
import { 
  SafeListing, 
  SafeReservation, 
  SafeUser 
} from "@/app/types";

import HeartButton from "../HeartButton";
import Button from "../Button";

interface ListingCardProps {
  data: SafeListing;
  reservation?: SafeReservation;
  onAction?: (id: string) => void;
  disabled?: boolean;
  actionLabel?: string;
  actionId?: string;
  currentUser?: SafeUser | null
};

const ListingCard: React.FC<ListingCardProps> = ({
  data,
  reservation,
  onAction,
  disabled,
  actionLabel,
  actionId = '',
  currentUser,
}) => {
  const router = useRouter();
  const { getByValue } = useCountries();

  const location = getByValue(data.locationValue);

  const handleCancel = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (disabled) return;

    onAction?.(actionId)
  }, [disabled, onAction, actionId]);

  const price = useMemo(() => {
    if (reservation) return reservation.totalPrice;
    return data.price;
  }, [reservation, data.price]);

  const reservationDate = useMemo(() => {
    if (!reservation) return null;

    const start = new Date(reservation.startDate);
    const end = new Date(reservation.endDate);

    return `${format(start, 'PP')} - ${format(end, 'PP')}`;
  }, [reservation]);

  return (
    <div 
      onClick={() => router.push(`/listings/${data.id}`)} 
      className="group block"
    >
      <div className="rounded-3xl border-2 border-blue-600 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className="p-3 pb-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={data.imageSrc}
              alt={`Listing in ${location?.label}`}
              fill
              className="object-cover"
            />
            <div className="absolute top-3 right-3">
              <HeartButton listingId={data.id} currentUser={currentUser} />
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-bold text-gray-800 line-clamp-1">
              {location?.region}, {location?.label}
            </h3>
          </div>

          <p className="text-sm text-gray-500 mb-3">
            {reservationDate || data.category}
          </p>

          <div className="flex items-center justify-between bg-blue-100 px-4 py-2 -mx-4 -mb-4 mt-2 rounded-b-3xl">
            <p className="text-gray-800 font-bold">${price}</p>
            {!reservation && <span className="text-sm font-medium">per night</span>}
          </div>

          {onAction && actionLabel && (
            <div className="mt-3">
              <Button
                disabled={disabled}
                small
                label={actionLabel} 
                onClick={handleCancel}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
 
export default ListingCard;