// import { NextResponse } from 'next/server';
// import { prisma } from '@/lib/prisma';

// // GET /api/departments - List departments for a university
// export async function GET(request: Request) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const universityId = searchParams.get('universityId');

//     if (!universityId) {
//       return NextResponse.json(
//         { error: 'University ID is required' },
//         { status: 400 }
//       );
//     }

//     const departments = await prisma.department.findMany({
//       where: {
//         universityId,
//       },
//       include: {
//         university: {
//           select: {
//             name: true,
//             domain: true,
//           },
//         },
//       },
//     });

//     return NextResponse.json(departments);
//   } catch (error) {
//     console.error('Error fetching departments:', error);
//     return NextResponse.json(
//       { error: 'Failed to fetch departments' },
//       { status: 500 }
//     );
//   }
// }

// // POST /api/departments - Create a new department
// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     const { name, code, universityId } = body;

//     if (!name || !code || !universityId) {
//       return NextResponse.json(
//         { error: 'Name, code, and university ID are required' },
//         { status: 400 }
//       );
//     }

//     // Check if university exists
//     const university = await prisma.university.findUnique({
//       where: { id: universityId },
//     });

//     if (!university) {
//       return NextResponse.json(
//         { error: 'University not found' },
//         { status: 404 }
//       );
//     }

//     // Create department
//     const department = await prisma.department.create({
//       data: {
//         name,
//         code,
//         universityId,
//       },
//       include: {
//         university: {
//           select: {
//             name: true,
//             domain: true,
//           },
//         },
//       },
//     });

//     return NextResponse.json(department);
//   } catch (error) {
//     console.error('Error creating department:', error);
//     return NextResponse.json(
//       { error: 'Failed to create department' },
//       { status: 500 }
//     );
//   }
// } 