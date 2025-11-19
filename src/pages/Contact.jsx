import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle.jsx';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.alert('메시지가 제출되었습니다. 감사합니다!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="py-12">
      <div className="mx-auto max-w-4xl px-4">
        <SectionTitle>Contact</SectionTitle>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)]/80 p-6 shadow-sm">
          <p className="mb-4 text-sm text-[var(--muted)]">협업이나 문의가 있다면 아래 폼으로 연락 주세요.</p>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input label="이름" name="name" value={form.name} onChange={handleChange} placeholder="이름을 입력하세요" />
            <Input
              label="이메일"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
            />
            <Input
              label="메시지"
              name="message"
              as="textarea"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="간단한 문의 내용을 작성해 주세요"
            />
            <Button type="submit" className="mt-2">
              Submit
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
