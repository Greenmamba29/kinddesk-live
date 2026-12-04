export interface Customer {
  id: string
  name: string
  email?: string
}

export function getCustomers(): Customer[] {
  if (!localStorage.length) {
    return [];
  }
  const customers: Customer[] = [];

  Object.keys(localStorage).forEach((key) => {
    let customer: { name?: string; email?: string } | null = null;
    try {
      // Other libraries share localStorage; skip anything that is not a saved customer.
      customer = JSON.parse(localStorage.getItem(key) as string);
    } catch {
      return;
    }
    if (customer && typeof customer === "object" && customer.name && customer.email) {
      customers.push({ id: key, name: customer.name, email: customer.email });
    }
  });

  return customers;
}

export function saveCustomer(customer: Customer): void {
  localStorage.setItem(customer.id, JSON.stringify({name: customer.name, email: customer.email}));
}

// Async so callers can attach .catch() and report storage failures.
export async function deleteCustomer(customerId: string): Promise<void> {
  localStorage.removeItem(customerId);
}
