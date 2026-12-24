import { useState, type ChangeEvent, type FormEvent } from 'react'

interface CustomerFormData {
  customerName: string;
  email: string;
  productName: string;
  quantity: number | "";
  additionalRequirements: string;
}

type FormErrors = Partial<Record<keyof CustomerFormData, string>>;

const QuotationPage = () => {

  const [formData, setFormData] = useState<CustomerFormData>({
    customerName: "",
    email: "",
    productName: "",
    quantity: 1,
    additionalRequirements: ""
  })

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);


  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>){
    const { name, value } = event.currentTarget;

    switch(name) {
      case "customerName":
        setFormData((prev) => ({
          ...prev,
          customerName: value
        }))
        break;

      case "email":
        setFormData((prev) => ({
          ...prev,
          email: value
        }))
        break;

      case "productName":
        setFormData((prev) => ({
          ...prev,
          productName: value
        }))
        break;

      case "quantity":
        setFormData((prev) => ({
          ...prev,
          quantity: value === "" ? "" : Number(value)
        }))
        break;

      case "additionalRequirements":
        setFormData((prev) => ({
          ...prev,
          additionalRequirements: value
        }))
        break;

    }
    setErrors((previous) => ({
      ...previous,
      [name]: undefined
    }));

    setSubmitted(false)
  }


  function validateForm():FormErrors {
    const newErrors: FormErrors = {};

    if(!formData.customerName.trim()){
      newErrors.customerName = "Customer name is required.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(formData.email.trim())){
      newErrors.email = "Enter a valid email address.";
    }

    if(!formData.productName.trim()){
      newErrors.productName = "Product name is required."
    }
    
    if(formData.quantity === "" || !Number.isInteger(formData.quantity) || formData.quantity < 1){
      newErrors.quantity = "Quantity must be a whole number of at least 1."
    }

    return newErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();

      const validationErrors = validateForm();

      setErrors(validationErrors);

      if (Object.keys(validationErrors).length > 0) {
          setSubmitted(false);
          return;
      }

      setSubmitted(true);

      console.log("Customer:", formData.customerName);
  }


  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="customerName">
        Customer Name
      </label>
      <input 
        id="customerName"
        name="customerName"
        type="text"
        value={formData.customerName}
        onChange={handleChange}
      />
      {errors.customerName && (
        <p className="text-sm text-red-600">
          {errors.customerName}
        </p>
      )}

      <label htmlFor="email">
          Email
      </label>
      <input 
        id="email"
        name="email"
        type="email" 
        value={formData.email}
        onChange={handleChange}
      />
      {errors.email && (
          <p className="text-sm text-red-600">
              {errors.email}
          </p>
      )}

      <label htmlFor="productName">
          Product Name
      </label>
      <input 
        id='productName'
        name="productName"
        type="text" 
        value={formData.productName}
        onChange={handleChange}
      />
      {errors.productName && (
          <p className="text-sm text-red-600">
              {errors.productName}
          </p>
      )}

      <label htmlFor="quantity">
          Quantity
      </label>

      <input 
        id='quantity'
        name="quantity"
        type="number" 
        value={formData.quantity}
        onChange={handleChange}
      />
      {errors.quantity && (
          <p className="text-sm text-red-600">
              {errors.quantity}
          </p>
      )}

      <label htmlFor="additionalRequirements">
          Requirements
      </label>

      <textarea 
        id='additionalRequirements'
        name="additionalRequirements"
        value={formData.additionalRequirements}
        onChange={handleChange}
        rows={4}
      />
      {errors.additionalRequirements && (
          <p className="text-sm text-red-600">
              {errors.additionalRequirements}
          </p>
      )}

      <button type="submit">
        Submit
      </button>

      {submitted && (
        <p className="rounded-lg bg-green-100 p-4 text-green-800">
            Your quotation form passed validation.
        </p>
      )}
      
    </form>
  )
}

export default QuotationPage