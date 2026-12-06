import useFetch from '../../hooks/useFetch.js';
import useFilters from '../../hooks/useFilters.js';
import AsyncContent from '../../components/AsyncContent.jsx';
import PackageCard from '../../components/PackageCard.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import PageBanner from '../../components/PageBanner.jsx';
import Pagination from '../../components/Pagination.jsx';
import { toQuery } from '../../services/api.js';
import { PACKAGE_TYPES } from '../../services/format.js';

export default function Packages() {
  const [filters, setFilter] = useFilters({ search: '', type: '', destination: '', minPrice: '', maxPrice: '', sort: 'newest' });
  const request = useFetch(`/packages${toQuery({ ...filters, limit: 6 })}`);
  const places = useFetch('/destinations?limit=100');

  return (
    <>
      <PageBanner title="Packages, hotels and activities" text="Compare prices, durations and ratings, then book your dates." />
      <div className="container">
        <div className="card filter-panel">
          <div className="row g-2">
            <div className="col-md-4">
              <input className="form-control" placeholder="Search by title" aria-label="Search" value={filters.search} onChange={(e) => setFilter({ search: e.target.value })} />
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select text-capitalize" aria-label="Type" value={filters.type} onChange={(e) => setFilter({ type: e.target.value })}>
                <option value="">All types</option>
                {PACKAGE_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-3">
              <select className="form-select" aria-label="Destination" value={filters.destination} onChange={(e) => setFilter({ destination: e.target.value })}>
                <option value="">All destinations</option>
                {places.data?.destinations.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select" aria-label="Sort" value={filters.sort} onChange={(e) => setFilter({ sort: e.target.value })}>
                <option value="newest">Newest first</option>
                <option value="priceLow">Price: low to high</option>
                <option value="priceHigh">Price: high to low</option>
                <option value="rating">Highest rated</option>
              </select>
            </div>
            <div className="col-6 col-md-2">
              <input className="form-control" type="number" min="0" placeholder="Min price" aria-label="Minimum price" value={filters.minPrice} onChange={(e) => setFilter({ minPrice: e.target.value })} />
            </div>
            <div className="col-6 col-md-2">
              <input className="form-control" type="number" min="0" placeholder="Max price" aria-label="Maximum price" value={filters.maxPrice} onChange={(e) => setFilter({ maxPrice: e.target.value })} />
            </div>
          </div>
        </div>
        <AsyncContent request={request}>
          {(data) => data.packages.length ? (
            <>
              <div className="row g-4">
                {data.packages.map((pack) => <div className="col-sm-6 col-lg-4" key={pack._id}><PackageCard pack={pack} /></div>)}
              </div>
              <Pagination page={data.page} pages={data.pages} onChange={(page) => setFilter({ page })} />
            </>
          ) : <EmptyState message="No packages match these filters" />}
        </AsyncContent>
      </div>
    </>
  );
}
