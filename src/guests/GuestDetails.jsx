/** Displays details about the selected guest */
export default function GuestDetails({ guest, onBack }) {
  return (
    <article className="guest-details">
      <h1>{guest.name}</h1>

      <p>
        <strong>Email:</strong> {guest.email}
      </p>

      <p>
        <strong>Phone:</strong> {guest.phone}
      </p>

      <p>
        <strong>Job:</strong> {guest.job}
      </p>

      <p>
        <strong>Bio:</strong> {guest.bio}
      </p>

      <button onClick={onBack}>
        Back to Guest List
      </button>
    </article>
  );
}