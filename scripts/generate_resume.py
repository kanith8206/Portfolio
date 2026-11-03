#!/usr/bin/env python3
"""Generate a clean, professional one-page resume PDF for M. Kishore Kanitkan.
Uses only verified information provided by Kishore — no invented content."""

import textwrap

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas

W, H = A4
INK = HexColor("#1b1917")
GREY = HexColor("#6e6862")
VIOLET = HexColor("#7c3aed")
SOFT = HexColor("#f2edfc")
LINE = HexColor("#e8e4dd")

MARGIN = 16 * mm

pdf = canvas.Canvas("/home/z/my-project/public/resume.pdf", pagesize=A4)
pdf.setTitle("M. Kishore Kanitkan — Resume")
pdf.setAuthor("M. Kishore Kanitkan")


def text(x, y, s, font="Helvetica", size=9.5, color=INK, align="l"):
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    if align == "l":
        pdf.drawString(x, y, s)
    elif align == "r":
        pdf.drawRightString(x, y, s)
    else:
        pdf.drawCentredString(x, y, s)


def section_title(x, y, label):
    text(x, y, label.upper(), "Helvetica-Bold", 10, VIOLET)
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.8)
    pdf.line(x, y - 3.2 * mm, W - MARGIN, y - 3.2 * mm)
    return y - 8 * mm


def bullet(x, y, s):
    pdf.setFillColor(VIOLET)
    pdf.circle(x + 1.2 * mm, y + 1.2 * mm, 1.1 * mm, stroke=0, fill=1)
    text(x + 4.5 * mm, y, s, "Helvetica", 9.5, INK)
    return y - 5.4 * mm


# ---------- Header ----------
y = H - MARGIN - 2 * mm
pdf.setFillColor(SOFT)
pdf.rect(MARGIN - 6 * mm, y - 22 * mm, W - 2 * MARGIN + 12 * mm, 30 * mm, stroke=0, fill=1)

text(MARGIN, y - 4 * mm, "M. Kishore Kanitkan", "Helvetica-Bold", 21, INK)
text(MARGIN, y - 11.5 * mm, "AI & Full-Stack Developer", "Helvetica", 11, VIOLET)
contact = "kanith770@gmail.com   |   +91 90434 75672   |   Karur, Tamil Nadu, India"
text(MARGIN, y - 18 * mm, contact, "Helvetica", 9, GREY)

y = y - 30 * mm

# ---------- Profile ----------
y = section_title(MARGIN, y, "Profile")
obj = ("Final-year B.Tech student in Computer Science and Business Systems with a strong interest in "
       "Artificial Intelligence, Machine Learning, and Full-Stack Development. Enjoys exploring emerging "
       "technologies and developing practical applications that address real-world challenges.")
pdf.setFont("Helvetica", 9.5)
pdf.setFillColor(INK)
for line in textwrap.wrap(obj, width=112):
    pdf.drawString(MARGIN, y, line)
    y -= 4.8 * mm
y -= 2 * mm

# ---------- Education ----------
y = section_title(MARGIN, y, "Education")
text(MARGIN, y, "B.Tech — Computer Science and Business Systems", "Helvetica-Bold", 10)
text(W - MARGIN, y, "2023 – 2027 (Expected)", "Helvetica", 9, GREY, "r")
y -= 4.8 * mm
text(MARGIN, y, "V.S.B College of Engineering", "Helvetica", 9.5, GREY)
text(W - MARGIN, y, "CGPA: 7.68", "Helvetica-Bold", 9, VIOLET, "r")
y -= 6.2 * mm

text(MARGIN, y, "Higher Secondary Certificate (HSC)", "Helvetica-Bold", 10)
text(W - MARGIN, y, "2023", "Helvetica", 9, GREY, "r")
y -= 4.8 * mm
text(MARGIN, y, "Velammal Matric Higher Secondary School, Theni", "Helvetica", 9.5, GREY)
text(W - MARGIN, y, "76.66%", "Helvetica-Bold", 9, VIOLET, "r")
y -= 8 * mm

# ---------- Experience ----------
y = section_title(MARGIN, y, "Experience")
text(MARGIN, y, "Machine Learning Intern — Brainery Spot Technologies", "Helvetica-Bold", 10)
y -= 5 * mm
y = bullet(MARGIN, y, "Developed and evaluated Machine Learning models using Python and Scikit-learn for predictive analytics tasks.")
y = bullet(MARGIN, y, "Evaluated model performance using Accuracy, Precision, Recall, and F1-Score.")
y -= 2.6 * mm

# ---------- Projects ----------
y = section_title(MARGIN, y, "Projects")
text(MARGIN, y, "Smart Rescue Coordination Platform", "Helvetica-Bold", 10)
y -= 4.8 * mm
for line in textwrap.wrap(
    "JavaScript-based disaster response platform supporting emergency assistance through SOS alerts, "
    "multilingual accessibility, emergency notifications, and rescue coordination.",
    width=108,
):
    text(MARGIN, y, line)
    y -= 4.8 * mm
y -= 1.0 * mm

text(MARGIN, y, "Paz — AI Anxiety Assistant", "Helvetica-Bold", 10)
y -= 4.8 * mm
for line in textwrap.wrap(
    "AI Anxiety Assistant platform designed with a responsive interface, multilingual support, and improved accessibility.",
    width=108,
):
    text(MARGIN, y, line)
    y -= 4.8 * mm
y -= 1.4 * mm

# ---------- Skills ----------
y = section_title(MARGIN, y, "Technical Skills")
skills = [
    ("Programming", "C, Python, Java, JavaScript"),
    ("Web Development", "HTML, CSS, React, Angular"),
    ("Tools & Technologies", "GitHub, VS Code, TensorFlow, OpenCV, NLP"),
    ("Soft Skills", "Leadership, Adaptability, Teamwork, Time Management"),
]
for label, items in skills:
    text(MARGIN, y, label + ":", "Helvetica-Bold", 9.5)
    text(MARGIN + 42 * mm, y, items, "Helvetica", 9.5, GREY)
    y -= 5.2 * mm
y -= 2.4 * mm

# ---------- Certifications ----------
y = section_title(MARGIN, y, "Certifications")
certs = [
    "Full Stack Developer in Java — Infosys Springboard",
    "Big Data Analytics — Future Skills Prime",
    "Generative AI in HR: Impact and Application of Gen AI HR Tools — Coursera",
    "IoT and Digital Transformation — NASSCOM",
]
for c in certs:
    y = bullet(MARGIN, y, c)

pdf.save()
print("resume.pdf generated")
