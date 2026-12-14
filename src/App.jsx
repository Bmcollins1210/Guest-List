import { useState, useEffect } from "react";

import GuestList from "./guests/GuestList";
import GuestDetails from "./guests/GuestDetails";
import { getGuests, getGuest } from "./api/guests";

/** Main Guest List application */
export default function App() {
  const [guests, setGuests] = useState(null);
  const [guestId, setGuestId] = useState(null);
  const [guest, setGuest] = useState(null);

  const [listError, setListError] = useState("");
  const [guestError, setGuestError] = useState("");

  // Fetch all guests when the application loads
  useEffect(() => {
    let active = true;

    async function loadGuests() {
      try {
        const data = await getGuests();

        if (active) {
          setGuests(data);
        }
      } catch (error) {
        if (active) {
          setListError(error.message);
        }
      }
    }

    loadGuests();

    return () => {
      active = false;
    };
  }, []);

  // Fetch guest details whenever guestId changes
  useEffect(() => {
    if (guestId === null) return;

    let active = true;

    async function loadGuest() {
      try {
        const data = await getGuest(guestId);

        if (!data) {
          throw new Error("Guest not found.");
        }

        if (active) {
          setGuest(data);
        }
      } catch (error) {
        if (active) {
          setGuestError(error.message);
        }
      }
    }

    loadGuest();

    return () => {
      active = false;
    };
  }, [guestId]);

  // Select an individual guest
  function selectGuest(id) {
    setGuest(null);
    setGuestError("");
    setGuestId(id);
  }

  // Return to the guest list
  function returnToList() {
    setGuestId(null);
  }

  // Display the selected guest
  if (guestId !== null) {
    return (
      <main>
        {guestError ? (
          <>
            <p className="error">{guestError}</p>
            <button onClick={returnToList}>Back</button>
          </>
        ) : guest ? (
          <GuestDetails guest={guest} onBack={returnToList} />
        ) : (
          <>
            <p>Loading guest details...</p>
            <button onClick={returnToList}>Back</button>
          </>
        )}
      </main>
    );
  }

  // Display the guest list
  return (
    <main>
      {listError ? (
        <p className="error">{listError}</p>
      ) : guests ? (
        <GuestList guests={guests} onSelectGuest={selectGuest} />
      ) : (
        <p>Loading guests...</p>
      )}
    </main>
  );
}
