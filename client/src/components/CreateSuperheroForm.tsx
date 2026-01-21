import { useForm, useFieldArray } from "react-hook-form";
import { Button } from "./ui/Buttons";
import { Input, Textarea } from "./ui/Inputs";
import { createSuperhero } from "../api/superhero";
import { CreateFormValues } from "../types/superhero";

export const CreateSuperheroForm = () => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateFormValues>({
    defaultValues: {
      superpowers: [{ value: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "superpowers",
  });

  const onSubmit = async (data: CreateFormValues) => {
    const formData = new FormData();

    formData.append("nickname", data.nickname);
    formData.append("realName", data.realName);
    formData.append("originDescription", data.originDescription);
    formData.append("catchPhrase", data.catchPhrase);

    data.superpowers.forEach((power) =>
      formData.append("superpowers", power.value)
    );

    Array.from(data.images || []).forEach((file) =>
      formData.append("images", file)
    );

    await createSuperhero(formData);

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-lg space-y-6"
    >
      <h2 className="text-2xl font-bold text-center text-gray-800">
        Create Superhero
      </h2>

      <div className="space-y-4">
        <Input
          {...register("nickname", { required: "Nickname is required" })}
          placeholder="e.g. Spider-Man"
          label="Nickname"
          error={errors.nickname?.message}
        />

        <Input
          {...register("realName", { required: "Real name is required" })}
          placeholder="e.g. Peter Parker"
          label="Real Name"
          error={errors.realName?.message}
        />

        <Input
          {...register("catchPhrase")}
          placeholder="With great power..."
          label="Catch Phrase"
        />

        <Textarea
          {...register("originDescription")}
          placeholder="How did it all start?"
          label="Origin Description"
          rows={3}
        />
      </div>

      <div className="space-y-3">
        <label className="font-medium text-gray-700 ml-1">Superpowers</label>
        <div className="space-y-2">
          {fields.map((field, index) => (
            <div key={field.id} className="flex gap-2 items-start">
              <Input
                {...register(`superpowers.${index}.value` as const, {
                  required: "Required",
                })}
                placeholder="Superpower"
                error={errors.superpowers?.[index]?.value?.message}
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => remove(index)}
                className="mt-0 border-red-200 text-red-500 hover:bg-red-50"
              >
                ✕
              </Button>
            </div>
          ))}
        </div>
        <Button
          type="button"
          variant="ghost"
          onClick={() => append({ value: "" })}
          className="text-xs"
        >
          + Add superpower
        </Button>
      </div>

      <div className="space-y-1">
        <label className="font-medium text-gray-700 ml-1">Images</label>
        <Input
          label="Upload Images"
          type="file"
          multiple
          accept="image/*"
          error={errors.images?.message}
          {...register("images")}
        />
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          type="submit"
          variant="success"
          disabled={isSubmitting}
          className="flex-1 py-3"
        >
          {isSubmitting ? "Saving..." : "Save Superhero"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => reset()}
          className="flex-1 py-3"
        >
          Reset
        </Button>
      </div>
    </form>
  );
};
