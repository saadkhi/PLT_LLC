'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import DeleteModal from './DeleteModal';
import { useRouter } from 'next/navigation';

interface ProjectsTableProps {
    initialProjects: any[];
}

const ProjectsTable = ({ initialProjects }: ProjectsTableProps) => {
    const router = useRouter();
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [deleteName, setDeleteName] = useState('');

    const handleDelete = async () => {
        if (!deleteId) return;

        try {
            const res = await fetch(`/api/admin/projects/${deleteId}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                router.refresh();
            } else {
                alert('Failed to delete project');
            }
        } catch (error) {
            console.error(error);
            alert('An error occurred');
        }
    };

    return (
        <>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-400 text-xs font-bold">
                        <tr>
                            <th className="px-8 py-5">Title</th>
                            <th className="px-8 py-5">Category</th>
                            <th className="px-8 py-5">Link</th>
                            <th className="px-8 py-5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {initialProjects.map((project) => (
                            <tr key={project.id} className="hover:bg-gray-50 transition group">
                                <td className="px-8 py-5">
                                    <p className="font-bold text-gray-900 group-hover:text-navy-900 transition">{project.title}</p>
                                </td>
                                <td className="px-8 py-5">
                                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold">
                                        {project.category?.name || 'N/A'}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-sm text-navy-700 font-medium">
                                    {project.link ? (
                                        <a href={project.link} target="_blank" className="hover:underline">Visit Site</a>
                                    ) : '—'}
                                </td>
                                <td className="px-8 py-5 text-right space-x-2">
                                    <Link
                                        href={`/admin/projects/${project.id}`}
                                        className="inline-flex items-center justify-center w-9 h-9 bg-gray-50 text-gray-400 rounded-xl hover:bg-navy-900 hover:text-white transition shadow-sm"
                                        title="Edit"
                                    >
                                        <span className="text-xs font-semibold">Edit</span>
                                    </Link>
                                    <button
                                        onClick={() => {
                                            setDeleteId(project.id);
                                            setDeleteName(project.title);
                                        }}
                                        className="inline-flex items-center justify-center w-9 h-9 bg-red-50 text-red-500 rounded-xl hover:bg-red-600 hover:text-white transition shadow-sm"
                                        title="Delete"
                                    >
                                        <span className="text-xs font-semibold">Del</span>
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {initialProjects.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-8 py-16 text-center">
                                    <p className="text-gray-400 font-medium">No projects found matching your search.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <DeleteModal
                isOpen={deleteId !== null}
                itemName={deleteName}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDelete}
            />
        </>
    );
};

export default ProjectsTable;
