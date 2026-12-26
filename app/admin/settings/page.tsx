"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { FiSettings } from "react-icons/fi";
import { easeInUp } from "@/animations/easeInUp";
import { ServicesStatusSkeleton } from "@/components/admin/skeletons/AdminSkeletons";

export default function SettingsPage() {
  const styles = {
    label: "text-xs font-bold tracking-widest uppercase text-secondary-dark",
    statusOnline: "text-xs font-bold tracking-widest uppercase text-green-400",
    statusOffline: "text-xs font-bold tracking-widest uppercase text-red-600"
  }

  const [mongoDBStatus, setMongoDBStatus] = useState("");
  const [cloudinaryStatus, setCloudinaryStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const testServers = async () => {
      try {
        const res = await fetch("/api/testServers");
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data = await res.json();
        setMongoDBStatus(data.mongodb);
        setCloudinaryStatus(data.cloudinary);
      } catch (err) {
        console.error("Failed to check server status:", err);
        setError("Could not check the server status. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    testServers();
  }, []);

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-2">Project Management</p>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-secondary">Settings</h1>
      </div>
      <motion.div 
        {...easeInUp}
        className="bg-primary-light border border-secondary-dark/10 rounded-xl py-10 px-6 sm:px-10 max-w-md">
        <h2 className="text-sm font-bold tracking-[0.15em] uppercase text-secondary mb-6 flex items-center gap-2">
          <FiSettings className="text-accent" aria-hidden /> Server status
        </h2>
        {loading ? (
          <ServicesStatusSkeleton />
        ) : error ? (
          <p role="alert" className="text-red-400 text-sm">{error}</p>
        ) : (
          <ul className="space-y-4">
            <li className="flex flex-row justify-between gap-4"><span className={styles.label}>DATABASE:</span> <span className={mongoDBStatus ? styles.statusOnline : styles.statusOffline}> {mongoDBStatus ? "online" : "offline"} </span></li>
            <li className="flex flex-row justify-between gap-4"><span className={styles.label}>MEDIA CDN:</span> <span className={cloudinaryStatus ? styles.statusOnline : styles.statusOffline}> {cloudinaryStatus ? "online" : "offline"}</span></li>
            <li className="flex flex-row justify-between gap-4"><span className={styles.label}>Auth SV:</span> <span className={styles.statusOnline}>  online</span></li>
            <li className="flex flex-row justify-between gap-4"><span className={styles.label}>MAIN SV:</span> <span className={styles.statusOnline}>  online</span></li>
          </ul>
        )}
      </motion.div>
    </div>
  );
}
