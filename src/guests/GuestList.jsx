/** Displays a list of all guests */
export default function GuestList({ guests, onSelectGuest }) {
  return (
    <>
      <h1>Guest List</h1>

      <p className="instructions">
        Select a guest to view more information.
      </p>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {guests.map((guest) => (
            <tr
              key={guest.id}
              onClick={() => onSelectGuest(guest.id)}
            >
              <td>
                <button type="button" className="guest-name">
                  {guest.name}
                </button>
              </td>

              <td>{guest.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {guests.length === 0 && <p>No guests found.</p>}
    </>
  );
}