/** 515 -> "₹515", 1100 -> "₹1,100" */
export const formatPrice = (n) => `₹${Number(n).toLocaleString('en-IN')}`
