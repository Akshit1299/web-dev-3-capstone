import useFetch from '../../hooks/useFetch.js';
import useFilters from '../../hooks/useFilters.js';
import AsyncContent from '../../components/AsyncContent.jsx';
import DestinationCard from '../../components/DestinationCard.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import PageBanner from '../../components/PageBanner.jsx';
import Pagination from '../../components/Pagination.jsx';
import { toQuery } from '../../services/api.js';
import { CATEGORIES } from '../../services/format.js';

export default function Destinations() {
  const [filters, setFilter] = useFilters({ search: '', category: '' });
  const request = useFetch(`/destinations${toQuery({ ...filters, limit: 6 })}`);

  return (
    <>
      <PageBanner title="Destinations" text="Search by name, country or the kind of trip you want." />
      <div className="container">
        <div className="card filter-panel">
          <div className="row g-2">
            <div className="col-md-8">
              <input className="form-control" placeholder="Search by name, country or keyword" aria-label="Search"
                value={filters.search} onChange={(e) => setFilter({ search: e.target.value })} />
            </div>
            <div className="col-md-4">
              <select className="form-select" aria-label="Category" value={filters.category} onChange={(e) => setFilter({ category: e.target.value })}>
                <option value="">All categories</option>
                {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
          </div>
        </div>
        <AsyncContent request={request}>
          {(data) => data.destinations.length ? (
            <>
              <div className="row g-4">
                {data.destinations.map((item) => (
                  <div className="col-sm-6 col-lg-4" key={item._id}><DestinationCard destination={item} /></div>
                ))}
              </div>
              <Pagination page={data.page} pages={data.pages} onChange={(page) => setFilter({ page })} />
            </>
          ) : <EmptyState message="No destinations match your search" />}
        </AsyncContent>
      </div>
    </>
  );
}
