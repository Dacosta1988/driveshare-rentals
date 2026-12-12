     import { useState } from "react";
     export default function VehicleForm({ onAddVehicle, onUpdateVehicle, vehicleToEdit }) {
     
       
  

    const [formError, setFormError] = useState("");
     
    function handleSubmit(event) {
        // Prevents the browser from reloading the page when the form is submitted.
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const make = data.get("make").trim();
        const model = data.get("model").trim();
        const photos = data.getAll("photos").filter((file) => file.name !== "");

         // Keep the form filled in if the owner needs to correct something.
         if (!make || !model) {
            setFormError("Enter a make and model.");
            return;
        }
         // Checks that the owner chose between one and four photos, and that they are all images.
        if ((!vehicleToEdit && photos.length === 0) || 
            photos.length > 4||
            photos.some((file) => !file.type.startsWith("image/"))
            ) {
                setFormError("Choose one to four files.");
            return;
        }


      const listing = {
  make,
  model,
  year: Number(data.get("year")),
  type: data.get("type"),
  pricePerWeek: Number(data.get("pricePerWeek")),
  images: photos.length > 0
    ? photos.map((file) => URL.createObjectURL(file))
    : vehicleToEdit?.images ?? [],
};

if (vehicleToEdit) {
  onUpdateVehicle(vehicleToEdit.id, listing);
} else {
  onAddVehicle(listing);
}

        setFormError("");
        form.reset();
    }

      return (
    <section>
      <h2>List Your Car</h2>

       {/* Each input has a name so we can read its value when the form is submitted. */}
      <form onSubmit={handleSubmit}>
        <label>
          Make
          <input name="make" type="text" required defaultValue={vehicleToEdit?.make} />
        </label>

        <label>
            Model
            <input name="model" type="text" required defaultValue={vehicleToEdit?.model} />
        </label>

        <label>
            Year
            <input name="year" type="number"  min="1900" required defaultValue={vehicleToEdit?.year} />
        </label>

        <label>
            Vehicle Type
            <select name="type" defaultValue={vehicleToEdit?.type ?? ""} required>
                <option value="" disabled>Select a type</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
            </select>
        </label>

        <label>
            Weekly Price ($)
            <input name="pricePerWeek" type="number" min="1" required
             defaultValue={vehicleToEdit?.pricePerWeek ?? ""} />
        </label>

             {/* Lets the owner choose up to four photos for the listing.
               The first photo will appear on the Browse card. */}
        <label>
            Vehicle Photos
            <input name="photos" type="file" accept="image/*" multiple />
        </label>

           {/* Shows the validation message only when there is an error. */}
        {formError && <p className="error">{formError}</p>}

              {/* Submits the form. The browser checks required fields before handleSubmit runs. */}
          <button type="submit">Add Vehicle</button>
      </form>
    </section>
  );
}




/*
NOTES
- VehicleForm collects the car details, weekly rate, and photos.
- The input names let FormData read each field when the form is submitted.
- The multiple attribute allows several photos. The four-photo limit
  will be checked separately in the submit handler.
*/


/** NOTE
 * onAddVehicle is a function that will be passed down from the parent 
 * component (App.jsx) to handle the form submission and add the new vehicle to the list.
 */
     
