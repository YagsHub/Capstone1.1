import React from "react";
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Users,
  Building2,
} from "lucide-react";
import { formatEventDateEnUS } from "../../utils/calendarDate";

const LOCATION_LABELS = {
  upperGym: "Upper Gym",
  lowerGym: "Lower Gym",
  auditorium: "Auditorium",
  gaisanoBldg: "Gaisano Building",
};

function formatTime(timeString) {
  if (!timeString) return "";
  const t = String(timeString).slice(0, 8);
  const time = new Date(`2000-01-01T${t}`);
  if (Number.isNaN(time.getTime())) return String(timeString);
  return time.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function proofUrl(event) {
  if (!event) return null;
  return event.image || event.imageUrl || event.image_url || null;
}

function creatorName(event) {
  if (!event) return null;
  return (
    event.createdByName ||
    event.created_by_name ||
    event.creatorName ||
    null
  );
}

/**
 * Read-only event details in a centered overlay (calendar / public-style viewing).
 */
const EventViewModal = ({
  isOpen,
  onClose,
  event,
  onEdit,
  canEdit = false,
}) => {
  if (!isOpen || !event) return null;

  const url = proofUrl(event);
  const locType = event.locationType || event.location_type;
  const locLabel = locType ? LOCATION_LABELS[locType] || locType : null;
  const orgName =
    event.organizationName || event.organization_name || null;
  const byName = creatorName(event);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-view-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[min(90dvh,900px)] flex flex-col overflow-hidden my-auto">
        <div className="flex items-start justify-between gap-3 p-4 sm:p-5 border-b bg-gradient-to-r from-blue-600 to-blue-700 text-white shrink-0">
          <h2
            id="event-view-title"
            className="text-lg sm:text-xl font-bold pr-2 leading-snug"
          >
            {event.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1 min-h-0">
          {event.status && (
            <p className="text-xs font-medium text-gray-600">
              Status:{" "}
              <span
                className={
                  event.status === "approved"
                    ? "text-green-600"
                    : event.status === "pending"
                      ? "text-amber-600"
                      : "text-red-600"
                }
              >
                {event.status}
              </span>
            </p>
          )}

          {url && (
            <div className="rounded-lg border border-gray-200 overflow-hidden bg-gray-100">
              <p className="text-[10px] font-semibold text-gray-600 px-2 py-1 bg-gray-200/80">
                Event proof / cover image
              </p>
              <img
                src={url}
                alt=""
                className="w-full max-h-56 object-contain bg-gray-50"
                loading="lazy"
              />
              <div className="p-2 bg-gray-50 border-t border-gray-200 flex flex-wrap gap-2">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors inline-block font-medium"
                >
                  View proof
                </a>
              </div>
            </div>
          )}

          {event.description ? (
            <p className="text-sm text-gray-700 whitespace-pre-wrap">
              {event.description}
            </p>
          ) : null}

          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-gray-400" />
              <span>{formatEventDateEnUS(event.date)}</span>
            </div>
            {event.time ? (
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-gray-400" />
                <span>{formatTime(event.time)}</span>
              </div>
            ) : null}
            {(event.location || locLabel) && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-gray-400" />
                <span>
                  {event.location}
                  {event.location && locLabel ? " · " : ""}
                  {locLabel || ""}
                </span>
              </div>
            )}
            {byName && (
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 shrink-0 text-gray-400" />
                <span>
                  <span className="text-gray-500">Created by </span>
                  {byName}
                </span>
              </div>
            )}
            {orgName && (
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 shrink-0 text-gray-400" />
                <span>
                  <span className="text-gray-500">Organization </span>
                  {orgName}
                </span>
              </div>
            )}
            {event.attendees != null && Number(event.attendees) > 0 && (
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 shrink-0 text-gray-400" />
                <span>Attendees: {event.attendees}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-end p-4 sm:p-5 border-t bg-gray-50 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium"
          >
            Close
          </button>
          {canEdit && typeof onEdit === "function" && (
            <button
              type="button"
              onClick={() => {
                onEdit(event);
                onClose();
              }}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
            >
              Edit event
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventViewModal;
