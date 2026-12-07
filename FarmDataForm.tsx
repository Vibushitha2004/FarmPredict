import FarmDataForm from '../FarmDataForm';

export default function FarmDataFormExample() {
  const handleSubmit = (data: any) => {
    console.log('Form submitted:', data);
  };

  return <FarmDataForm onSubmit={handleSubmit} />;
}
