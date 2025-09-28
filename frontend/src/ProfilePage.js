import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfilePage = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = {
                    headers: {
                        'x-auth-token': token
                    }
                };
                const res = await axios.get('http://localhost:5000/api/auth', config);
                setUser(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, []);

    if (loading) {
        return <div>Memuat profil...</div>;
    }

    if (!user) {
        return <div>Harap login untuk melihat profil Anda.</div>;
    }

    return (
        <div className="profile-container">
            <h2>Profil Pengguna</h2>
            <p><strong>Nama Pengguna:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            {/* Di sini Anda bisa menambahkan fitur lain, seperti riwayat pesanan */}
        </div>
    );
};

export default ProfilePage;