import { useState } from "react";
import Subscriptionsbanner from "./Subscriptions-banner";
import Transactionfilters from "./Transactions-filters";
import Transactionsheader from "./Transactions-header";
import Transactionstable, { transactions } from "./Transactions-table";

const Transactions = () => {

    const PAGE_SIZE = 7; // rows shown per page

  // ---------------------------------------------------------------
  // STATE (shared by the filter bar and the table)
  // ---------------------------------------------------------------
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  // changing a filter always sends you back to page 1
  const changeSearch = (value) => {
    setSearch(value);
    setPage(1);
  };
  const changeCategory = (value) => {
    setCategory(value);
    setPage(1);
  };
  const changeStatus = (value) => {
    setStatus(value);
    setPage(1);
  };

  // ---------------------------------------------------------------
  // DERIVED VALUES
  // ---------------------------------------------------------------
  const query = search.trim().toLowerCase();

  // every transaction that matches the filters (all pages)
  const visible = transactions.filter((t) => {
    const matchesSearch =
      query === "" ||
      t.name.toLowerCase().includes(query) ||
      t.note.toLowerCase().includes(query) ||
      t.category.toLowerCase().includes(query);
    const matchesCategory = category === "all" || t.category === category;
    const matchesStatus = status === "all" || t.status === status;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // pagination: only the rows for the current page go to the table
  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageRows = visible.slice(start, start + PAGE_SIZE);

  // "Total spending for October": all the money that went out
  const spending = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum - t.amount, 0);
  const spendingText = spending.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  // downloads every row that matches the filters (not just this page) as a .csv
  const exportCsv = () => {
    const rows = [
      ["Transaction", "Note", "Date", "Category", "Status", "Amount"],
      ...visible.map((t) => [
        t.name,
        t.note,
        t.date,
        t.category,
        t.status,
        t.amount,
      ]),
    ];
    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4 pb-6">
      <Transactionsheader onExport={exportCsv} spending={spendingText} />
      <Subscriptionsbanner />
      <Transactionfilters search={search} setSearch={changeSearch} category={category} setCategory={changeCategory}
      status={status} setStatus={changeStatus} />
      <Transactionstable transactions={pageRows} total={visible.length} start={start} hasPrevious={currentPage > 1}
      hasNext={currentPage < totalPages} onPrevious={() => setPage(currentPage - 1)}
      onNext={() => setPage(currentPage + 1)} />
    </div>
  );
};

export default Transactions;