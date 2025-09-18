export const contentSchemas = {
  blog: [
    { name: 'title', type: 'text', label: 'Title', required: true },
    { name: 'body', type: 'richtext', label: 'Body', required: true },
    { name: 'author', type: 'text', label: 'Author', required: false },
    { name: 'isPublished', type: 'checkbox', label: 'Published', required: false }
  ],
  contact: [
    { name: 'name', type: 'text', label: 'Name', required: true },
    { name: 'email', type: 'email', label: 'Email', required: true },
    { name: 'phone', type: 'text', label: 'Phone', required: false },
    { name: 'priority', type: 'radio', label: 'Priority', required: true, options: ['Low', 'Medium', 'High'] }
  ],
  project: [
    { name: 'name', type: 'text', label: 'Project Name', required: true },
    { name: 'description', type: 'textarea', label: 'Description', required: true },
    { name: 'startDate', type: 'date', label: 'Start Date', required: false },
    { name: 'status', type: 'select', label: 'Status', required: true, options: ['Planning', 'In Progress', 'Completed'] }
  ],
  product: [
    { name: 'name', type: 'text', label: 'Product Name', required: true },
    { name: 'price', type: 'number', label: 'Price', required: true },
    { name: 'stock', type: 'number', label: 'Stock Quantity', required: false },
    { name: 'image', type: 'file', label: 'Product Image', required: false }
  ],
  event: [
    { name: 'title', type: 'text', label: 'Event Title', required: true },
    { name: 'date', type: 'date', label: 'Event Date', required: true },
    { name: 'location', type: 'text', label: 'Location', required: false },
    { name: 'category', type: 'select', label: 'Category', required: true, options: ['Conference', 'Workshop', 'Webinar'] }
  ]
};

// List of available content types
export const contentTypes = Object.keys(contentSchemas);