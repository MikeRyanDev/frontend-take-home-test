import { Link, useParams } from 'react-router-dom';

export function TicketDetailPage() {
  const { ticketId } = useParams();

  return (
    <section>
      <h2>Ticket details</h2>
      <p>
        Route parameter: <code>{ticketId ?? 'missing'}</code>
      </p>
      <p>
        This route is intentionally sparse. Candidates should decide how detail
        data loads, what gets edited here, and how it connects back to the list.
      </p>
      <p><Link to="/">Back to list</Link></p>
    </section>
  );
}
