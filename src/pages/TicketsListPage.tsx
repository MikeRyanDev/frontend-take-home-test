import { Link } from 'react-router-dom';
export function TicketsListPage() {
  return (
    <section>
      <h2>Ticket list</h2>

      <p>
        This route is intentionally sparse. Candidates should decide how ticket
        data loads, how filters work, and how the list updates after edits.
      </p>

      <p>
        <button type="button" disabled>
          Add ticket TODO
        </button>
      </p>

      <p>
        <label>
          Search
          <input disabled placeholder="TODO" />
        </label>
      </p>

      <p>
        <label>
          Assignee
          <select disabled defaultValue="">
            <option value="">Filter by assignee</option>
          </select>
        </label>
      </p>

      <ul>
        <li>
          <p>
            <strong>Example ticket row placeholder</strong>
          </p>
          <p>Status: TODO</p>
          <p>Assignee: TODO</p>
          <p>
            <button type="button" disabled>
              Complete TODO
            </button>{' '}
            <Link to="/tickets/example-id">View details</Link>
          </p>
        </li>
      </ul>
    </section>
  );
}
