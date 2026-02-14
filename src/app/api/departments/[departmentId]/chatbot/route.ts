import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

interface Department {
  id: string;
  name: string;
  companyId: string;
  chatbotConfig?: any;
}

export async function GET(
  request: Request,
  { params }: { params:Promise<{ departmentId: string }>  }
) {
  try {
    const { departmentId } = await params;  
    console.log('Looking up department with ID:', departmentId);
    
    // First, let's check all departments
    const allDepartments = await prisma.dept.findMany({
      select: { id: true, name: true }
    });
    console.log('Available departments:', allDepartments);

    const department = await prisma.dept.findUnique({
      where: { id: departmentId }
    }) as Department;

    console.log('Found department:', department);

    if (!department) {
      return NextResponse.json(
        { error: 'Department not found' },
        { status: 404 }
      );
    }

    // If chatbotConfig is null, return a default configuration
    const chatbotConfig = department.chatbotConfig || {
      welcomeMessage: "Hello! How can I help you today?",
      theme: {
        primaryColor: "#3182CE",
        secondaryColor: "#2C5282"
      },
      model: "gpt-3.5-turbo",
      temperature: 0.7,
      maxTokens: 1000
    };

    console.log('Returning chatbot config:', chatbotConfig);
    return NextResponse.json({ chatbotConfig });
  } catch (error) {
    console.error('Error fetching department chatbot config:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 