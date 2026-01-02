import React from "react";

const ProductList = ({ products, viewMode, onEdit, onDelete }) => {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No products found</h3>
        <p>Try adjusting your search or add a new product</p>
      </div>
    );
  }

  if (viewMode === "list") {
    return (
      <table className="list-view">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>
                <span className="category">{product.category}</span>
              </td>
              <td>₹{product.price.toFixed(2)}</td>
              <td>{product.stock}</td>
              <td>{product.description || "-"}</td>
              <td>
                <div className="product-actions">
                  <button className="btn-edit" onClick={() => onEdit(product)}>
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(product.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <div className="card-view">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <span className="category">{product.category}</span>
          <div className="price">₹{product.price.toFixed(2)}</div>
          <div className="stock">Stock: {product.stock}</div>
          {product.description && (
            <div className="description">{product.description}</div>
          )}
          <div className="product-actions">
            <button className="btn-edit" onClick={() => onEdit(product)}>
              Edit
            </button>
            <button className="btn-delete" onClick={() => onDelete(product.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
