const universities = [
  { name: 'University A', minGrade: 60, country: 'UK', intakes: ['Sep 2026', 'Jan 2027'], scholarship: 2000 },
  { name: 'University B', minGrade: 70, country: 'UK', intakes: ['Sep 2026'], scholarship: 3000 },
  { name: 'University C', minGrade: 65, country: 'UK', intakes: ['Jan 2027'], scholarship: 2500 }
];

function convertGrade(country, grade) {
  if (country === 'India') return grade >= 75 ? 70 : grade >= 60 ? 60 : grade;
  if (country === 'Nigeria') return grade >= 80 ? 65 : grade;
  return grade;
}

export default function handler(req, res) {
  const { grade, country, intake } = req.body || {};
  const g = convertGrade(country, Number(grade || 0));
  res.status(200).json(
    universities.map(u => ({
      university: u.name,
      eligible: g >= u.minGrade && u.intakes.includes(intake),
      scholarship: g >= u.minGrade && u.intakes.includes(intake) ? u.scholarship : 0
    }))
  );
}
