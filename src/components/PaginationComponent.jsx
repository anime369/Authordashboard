import React from "react";
import { Pagination } from "react-bootstrap";

const PaginationComponent = ({ totalItems, itemsPerPage, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <Pagination className="justify-content-center">
      <Pagination.Prev
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      />
      {[...Array(totalPages).keys()].map((num) => (
        <Pagination.Item
          key={num + 1}
          active={num + 1 === currentPage}
          onClick={() => onPageChange(num + 1)}
        >
          {num + 1}
        </Pagination.Item>
      ))}
      <Pagination.Next
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      />
    </Pagination>
  );
};

export default PaginationComponent;
