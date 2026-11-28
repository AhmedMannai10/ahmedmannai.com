const TableWrapper = ({ children }) => {
  return (
    <div className="my-6 w-full overflow-x-auto rounded-thumb border border-line bg-mist-hi shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04)]">
      <table className="my-0 w-full [&_td:first-child]:!pl-4 [&_td:last-child]:!pr-4 [&_td]:px-4 [&_th:first-child]:!pl-4 [&_th:last-child]:!pr-4 [&_th]:px-4">
        {children}
      </table>
    </div>
  )
}

export default TableWrapper
