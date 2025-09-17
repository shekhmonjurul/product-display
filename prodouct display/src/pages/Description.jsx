import { useState } from "react"
import { Navigate, useNavigate } from "react-router-dom"

export default function Description() {
  const [formdata, setFormdata] = useState({
    description: "",
    tabe: ""
  })
  const naviget = useNavigate()
  const [file, setFile] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormdata((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!file) {
      alert("Select an image file")
      return
    }

    const SubmitFormData = new FormData()
    SubmitFormData.append("description", formdata.description)
    SubmitFormData.append("tabe", formdata.tabe)
    SubmitFormData.append("file", file)

    try {
      const res = await fetch("http://api.poxygenbd.com/api/products", {
        method: "POST",
        body: SubmitFormData
      })

      if (res.ok) {
        alert("Form submitted successfully")
        naviget("products-details")
      } else {
        alert("Submission failed")
      }
    } catch (err) {
      console.error(err)
      alert("Error occurred during submission")
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            name="description"
            placeholder="Type....."
            value={formdata.description}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            type="file"
            name="file"
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>

        <div style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row"

        }}>
          <div style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "row"
          }}>
            <input
              type="radio"
              name="tabe"
              id="tabe1"
              value="Tabe1"
              checked={formdata.tabe === "Tabe1"}
              onChange={handleChange}
            />
            <label htmlFor="tabe1">Tabe 1</label>
          </div>

          <div style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "row"
          }}>
            <input
              type="radio"
              name="tabe"
              id="tabe2"
              value="Tabe2"
              checked={formdata.tabe === "Tabe2"}
              onChange={handleChange}
            />
            <label htmlFor="tabe2">Tabe 2</label>
          </div>
        </div>

        <div>
          <button type="submit">Done</button>
        </div>
      </form>
    </>
  )
}
