import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    console.log('Attempting to connect to database...');
    await prisma.$connect();
    console.log('Database connection successful');

    // Fetch companies and departments separately
    const companies = await prisma.company.findMany();
    const allDepts = await prisma.dept.findMany({
      select: { id: true, name: true, companyId: true }
    });

    // Attach depts to their companies
    const companiesWithDepts = companies.map(company => ({
      ...company,
      depts: allDepts.filter(dept => dept.companyId === company.id)
    }));

    console.log('Companies fetched successfully:', companiesWithDepts);
    return NextResponse.json(companiesWithDepts);
  } catch (error) {
    console.error('Error fetching companies:', error);
    return NextResponse.json(
      { error: 'Failed to fetch companies' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
} 