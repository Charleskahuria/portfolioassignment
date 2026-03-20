import Head from "next/head";
import { useState } from "react";
import styles from "../styles/Contact.module.css";

export default function Contact() {
  let [form, setForm] = useState({ name: "", email: "", message: "" });
  let [sent, setSent] = useState(false);

  let handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    // In a real app you would send this to an API route
    setSent(true);
  };

  return (
    <>
      <Head>
        <title>Contact — Charles</title>
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <p className={styles.tag}>Contact</p>
          <h1 className={styles.title}>
            Let's work
            <br />
            together.
          </h1>
          <p className={styles.subtitle}>
            Have a project in mind or just want to say hi?
            <br />
            Fill out the form and I'll get back to you.
          </p>
        </div>

        {sent ? (
          <div className={styles.success}>
            ✓ Message sent! I'll get back to you soon.
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>Name</label>
                <input
                  className={styles.input}
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Email</label>
                <input
                  className={styles.input}
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Message</label>
              <textarea
                className={styles.textarea}
                name="message"
                placeholder="Tell me about your project..."
                rows={6}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className={styles.btn}>
              Send Message
            </button>
          </form>
        )}
      </main>
    </>
  );
}
