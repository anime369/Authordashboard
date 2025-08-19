import React, { useState } from "react";
import { Table, Badge, Pagination } from "react-bootstrap";

const articlesData = [
  {
    title: "The Art of Storytelling: A Guide to Captivating Your Audience",
    status: "Published",
    lastEdited: "2 days ago",
  },
  {
    title: "Crafting Compelling Characters: A Step-by-Step Approach",
    status: "Draft",
    lastEdited: "1 week ago",
  },
  {
    title: "Mastering Dialogue in Fiction: Techniques for Realistic Conversations",
    status: "Published",
    lastEdited: "2 weeks ago",
  },
  {
    title: "Exploring Narrative Structures: Building Strong Plots",
    status: "Draft",
    lastEdited: "3 weeks ago",
  },
  {
    title: "Editing Essentials: Polishing Your Prose for Clarity",
    status: "Published",
    lastEdited: "1 month ago",
  },
];

function Articles() {
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 3;

  const indexOfLast = currentPage * articlesPerPage;
  const indexOfFirst = indexOfLast - articlesPerPage;
  const currentArticles = articlesData.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(articlesData.length / articlesPerPage);

  return (
    <div style={{ padding: "20px", flex: 1 }}>
      <h2 style={{ marginBottom: "20px" }}>My Articles</h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Last Edited</th>
          </tr>
        </thead>
        <tbody>
          {currentArticles.map((article, index) => (
            <tr key={index}>
              <td>{article.title}</td>
              <td>
                {article.status === "Published" ? (
                  <Badge bg="success">{article.status}</Badge>
                ) : (
                  <Badge bg="secondary">{article.status}</Badge>
                )}
              </td>
              <td>{article.lastEdited}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Pagination */}
      <Pagination>
        {[...Array(totalPages)].map((_, index) => (
          <Pagination.Item
            key={index + 1}
            active={index + 1 === currentPage}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </Pagination.Item>
        ))}
      </Pagination>
    </div>
  );
}

export default Articles;
