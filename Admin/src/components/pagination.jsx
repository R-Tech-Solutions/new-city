import React from "react";

const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
    maxPageButtons = 5,
}) => {
    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
        const pages = [];
        let start = Math.max(1, currentPage - Math.floor(maxPageButtons / 2));
        let end = start + maxPageButtons - 1;

        if (end > totalPages) {
            end = totalPages;
            start = Math.max(1, end - maxPageButtons + 1);
        }

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    };

    return (
        <div style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            marginTop: "2rem"
        }}>
            <nav>
                <ul style={{
                    display: "flex",
                    listStyle: "none",
                    padding: 0,
                    gap: "0.5rem"
                }}>
                    <li>
                        <button
                            onClick={() => onPageChange(1)}
                            disabled={currentPage === 1}
                            aria-label="First Page"
                        >
                            {"<<"}
                        </button>
                    </li>
                    <li>
                        <button
                            onClick={() => onPageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            aria-label="Previous Page"
                        >
                            {"<"}
                        </button>
                    </li>
                    {getPageNumbers().map((page) => (
                        <li key={page}>
                            <button
                                onClick={() => onPageChange(page)}
                                style={{
                                    fontWeight: page === currentPage ? "bold" : "normal",
                                    background: page === currentPage ? "#007bff" : "white",
                                    color: page === currentPage ? "white" : "black",
                                    borderRadius: "4px",
                                    border: "1px solid #ccc",
                                    padding: "0.3rem 0.7rem",
                                    cursor: "pointer"
                                }}
                                aria-current={page === currentPage ? "page" : undefined}
                            >
                                {page}
                            </button>
                        </li>
                    ))}
                    <li>
                        <button
                            onClick={() => onPageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            aria-label="Next Page"
                        >
                            {">"}
                        </button>
                    </li>
                    <li>
                        <button
                            onClick={() => onPageChange(totalPages)}
                            disabled={currentPage === totalPages}
                            aria-label="Last Page"
                        >
                            {">>"}
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Pagination;