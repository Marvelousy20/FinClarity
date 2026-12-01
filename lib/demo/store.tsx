"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { initialTransactions } from "@/lib/data/demo-finance";
import { NOVEMBER_ID } from "@/lib/data/demo-finance";
import type {
  BusinessProfile,
  Category,
  DeletionRequest,
  DemoAccount,
  ExpertEnquiry,
  PlanId,
  SetupChoice,
  Transaction,
  UploadedFileMeta,
} from "@/lib/types";

const STORAGE_KEY = "finclarity.demo.v1";

export const emptyProfile: BusinessProfile = {
  name: "",
  industry: "",
  size: "",
  currency: "NGN",
  goal: "",
};

export const bloomProfile: BusinessProfile = {
  name: "Bloom Fashion",
  industry: "Retail",
  size: "1–5 employees",
  currency: "NGN",
  goal: "Increase profitability",
};

type Persisted = {
  signedIn: boolean;
  account: DemoAccount | null;
  profile: BusinessProfile;
  periodId: string;
  compare: boolean;
  transactions: Transaction[];
  files: UploadedFileMeta[];
  deletionRequest: DeletionRequest | null;
  onboardingStep: 1 | 2 | 3;
  setupChoice: SetupChoice;
  selectedPlan: PlanId | null;
  enquiries: ExpertEnquiry[];
};

const initialPersisted: Persisted = {
  signedIn: false,
  account: null,
  profile: emptyProfile,
  periodId: NOVEMBER_ID,
  compare: false,
  transactions: initialTransactions,
  files: [],
  deletionRequest: null,
  onboardingStep: 1,
  setupChoice: "",
  selectedPlan: null,
  enquiries: [],
};

type Action =
  | { type: "hydrate"; payload: Persisted }
  | { type: "sign-up"; name: string; email: string; plan: PlanId | null }
  | { type: "sign-in" }
  | { type: "sign-in-sample" }
  | { type: "sign-out" }
  | { type: "update-account"; name: string; email: string }
  | { type: "set-profile"; profile: Partial<BusinessProfile> }
  | { type: "set-step"; step: 1 | 2 | 3 }
  | { type: "set-setup"; choice: SetupChoice }
  | { type: "complete-onboarding" }
  | { type: "set-period"; periodId: string }
  | { type: "set-compare"; compare: boolean }
  | { type: "set-plan"; plan: PlanId | null }
  | { type: "patch-transaction"; id: string; patch: Partial<Transaction> }
  | { type: "add-files"; files: UploadedFileMeta[] }
  | { type: "remove-file"; id: string }
  | { type: "mark-files-ready" }
  | { type: "request-deletion"; request: DeletionRequest; clearLocal: boolean }
  | { type: "add-enquiry"; enquiry: ExpertEnquiry }
  | { type: "reset-demo-data" };

function reducer(state: Persisted, action: Action): Persisted {
  switch (action.type) {
    case "hydrate":
      return action.payload;
    case "sign-up":
      return {
        ...state,
        signedIn: true,
        selectedPlan: action.plan,
        account: {
          name: action.name,
          email: action.email,
          onboarded: false,
          createdAt: new Date().toISOString(),
        },
        profile: { ...emptyProfile },
        onboardingStep: 1,
        setupChoice: "",
      };
    case "sign-in":
      if (!state.account) return state;
      return { ...state, signedIn: true };
    case "sign-in-sample":
      return {
        ...state,
        signedIn: true,
        account: {
          name: state.account?.name ?? "Bloom Fashion",
          email: state.account?.email ?? "owner@bloomfashion.com",
          onboarded: true,
          createdAt: state.account?.createdAt ?? new Date().toISOString(),
        },
        profile: bloomProfile,
        onboardingStep: 3,
        setupChoice: "sample",
      };
    case "sign-out":
      return { ...state, signedIn: false };
    case "update-account":
      if (!state.account) return state;
      return { ...state, account: { ...state.account, name: action.name, email: action.email } };
    case "set-profile":
      return { ...state, profile: { ...state.profile, ...action.profile, currency: "NGN" } };
    case "set-step":
      return { ...state, onboardingStep: action.step };
    case "set-setup":
      return { ...state, setupChoice: action.choice };
    case "complete-onboarding":
      if (!state.account) return state;
      return {
        ...state,
        account: { ...state.account, onboarded: true },
        onboardingStep: 3,
      };
    case "set-period":
      return { ...state, periodId: action.periodId };
    case "set-compare":
      return { ...state, compare: action.compare };
    case "set-plan":
      return { ...state, selectedPlan: action.plan };
    case "patch-transaction":
      return {
        ...state,
        transactions: state.transactions.map((transaction) => {
          if (transaction.id !== action.id) return transaction;
          const next = { ...transaction, ...action.patch };
          if (next.status === "confirmed" && next.category === "Needs review") {
            return transaction;
          }
          if (next.category === "Needs review") next.status = "needs_review";
          if (next.category === "Personal spending") next.status = "personal";
          return next;
        }),
      };
    case "add-files":
      return { ...state, files: [...action.files, ...state.files] };
    case "remove-file":
      return { ...state, files: state.files.filter((file) => file.id !== action.id) };
    case "mark-files-ready":
      return {
        ...state,
        files: state.files.map((file) => ({
          ...file,
          status: "demo_ready",
          message: "Read. The lines to confirm are below.",
        })),
      };
    case "request-deletion":
      if (!action.clearLocal) {
        return { ...state, deletionRequest: action.request };
      }
      return {
        ...state,
        transactions: initialTransactions,
        files: [],
        enquiries: [],
        profile: state.account?.onboarded ? bloomProfile : emptyProfile,
        setupChoice: "sample",
        deletionRequest: action.request,
      };
    case "add-enquiry":
      return { ...state, enquiries: [action.enquiry, ...state.enquiries] };
    case "reset-demo-data":
      return {
        ...state,
        transactions: initialTransactions,
        files: [],
        profile: state.account?.onboarded ? bloomProfile : emptyProfile,
      };
    default:
      return state;
  }
}

function sanitize(value: unknown): Persisted | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Partial<Persisted>;
  if (!Array.isArray(record.transactions) || record.transactions.length === 0) return null;
  return {
    ...initialPersisted,
    ...record,
    profile: { ...emptyProfile, ...record.profile, currency: "NGN" },
    transactions: record.transactions,
    files: Array.isArray(record.files) ? record.files : [],
    enquiries: Array.isArray(record.enquiries) ? record.enquiries : [],
  };
}

type DemoContextValue = Persisted & {
  ready: boolean;
  signUp: (input: { name: string; email: string; plan: PlanId | null }) => void;
  signIn: () => boolean;
  signInSample: () => void;
  signOut: () => void;
  updateAccount: (input: { name: string; email: string }) => void;
  setProfile: (profile: Partial<BusinessProfile>) => void;
  setStep: (step: 1 | 2 | 3) => void;
  setSetup: (choice: SetupChoice) => void;
  completeOnboarding: () => void;
  setPeriod: (periodId: string) => void;
  setCompare: (compare: boolean) => void;
  setPlan: (plan: PlanId | null) => void;
  patchTransaction: (id: string, patch: Partial<Transaction>) => void;
  setCategory: (id: string, category: Category) => void;
  confirmTransaction: (id: string) => void;
  markPersonal: (id: string) => void;
  flagTransaction: (id: string) => void;
  addFiles: (files: UploadedFileMeta[]) => void;
  removeFile: (id: string) => void;
  markFilesReady: () => void;
  requestDeletion: (clearLocal: boolean) => void;
  addEnquiry: (enquiry: Omit<ExpertEnquiry, "id" | "savedAt">) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialPersisted);
  const [ready, setReady] = useReducer((value: boolean) => value || true, false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = sanitize(JSON.parse(raw));
        if (parsed) dispatch({ type: "hydrate", payload: parsed });
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setReady();
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [ready, state]);

  const value = useMemo<DemoContextValue>(() => {
    return {
      ...state,
      ready,
      signUp: (input) => dispatch({ type: "sign-up", ...input }),
      signIn: () => {
        if (!state.account) return false;
        dispatch({ type: "sign-in" });
        return true;
      },
      signInSample: () => dispatch({ type: "sign-in-sample" }),
      signOut: () => dispatch({ type: "sign-out" }),
      updateAccount: (input) => dispatch({ type: "update-account", ...input }),
      setProfile: (profile) => dispatch({ type: "set-profile", profile }),
      setStep: (step) => dispatch({ type: "set-step", step }),
      setSetup: (choice) => dispatch({ type: "set-setup", choice }),
      completeOnboarding: () => dispatch({ type: "complete-onboarding" }),
      setPeriod: (periodId) => dispatch({ type: "set-period", periodId }),
      setCompare: (compare) => dispatch({ type: "set-compare", compare }),
      setPlan: (plan) => dispatch({ type: "set-plan", plan }),
      patchTransaction: (id, patch) => dispatch({ type: "patch-transaction", id, patch }),
      setCategory: (id, category) => dispatch({ type: "patch-transaction", id, patch: { category } }),
      confirmTransaction: (id) => dispatch({ type: "patch-transaction", id, patch: { status: "confirmed" } }),
      markPersonal: (id) =>
        dispatch({
          type: "patch-transaction",
          id,
          patch: { category: "Personal spending", status: "personal" },
        }),
      flagTransaction: (id) => dispatch({ type: "patch-transaction", id, patch: { status: "flagged" } }),
      addFiles: (files) => dispatch({ type: "add-files", files }),
      removeFile: (id) => dispatch({ type: "remove-file", id }),
      markFilesReady: () => dispatch({ type: "mark-files-ready" }),
      requestDeletion: (clearLocal) =>
        dispatch({
          type: "request-deletion",
          clearLocal,
          request: {
            id: `del-${Date.now()}`,
            requestedAt: new Date().toISOString(),
            clearedLocalDemo: clearLocal,
            outcome: clearLocal
              ? "Your records on this device were cleared. Email hello@monivvia.com if you also want written confirmation."
              : "Deletion requested. Email hello@monivvia.com if you want written confirmation.",
          },
        }),
      addEnquiry: (enquiry) =>
        dispatch({
          type: "add-enquiry",
          enquiry: { ...enquiry, id: `enq-${Date.now()}`, savedAt: new Date().toISOString() },
        }),
    };
  }, [ready, state]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo must be used within DemoProvider");
  return value;
}
